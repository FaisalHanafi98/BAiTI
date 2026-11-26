package my.baiti.common.storage;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class LocalStorageService implements StorageService {
  public static final long MAX_BYTES = 5L * 1024L * 1024L;
  private static final Map<String, MediaType> ALLOWED_TYPES =
      Map.of(
          "jpg", MediaType.IMAGE_JPEG,
          "jpeg", MediaType.IMAGE_JPEG,
          "png", MediaType.IMAGE_PNG,
          "pdf", MediaType.APPLICATION_PDF);

  private final Path root;

  public LocalStorageService(
      @Value("${baiti.storage.local-dir:${java.io.tmpdir}/baiti-uploads}") String rootDir) {
    this.root = Path.of(rootDir).toAbsolutePath().normalize();
  }

  @Override
  public StoredFile store(UUID tenantId, String module, MultipartFile file) {
    if (file == null || file.isEmpty() || file.getSize() <= 0) {
      throw new StorageValidationException("Proof file must not be empty");
    }
    if (file.getSize() > MAX_BYTES) {
      throw new StorageValidationException("Proof file exceeds 5 MB limit");
    }
    String ext = extensionOf(file.getOriginalFilename());
    MediaType expectedType = ALLOWED_TYPES.get(ext);
    if (expectedType == null) {
      throw new StorageValidationException("Allowed proof types are JPG, PNG, and PDF");
    }
    try (InputStream headStream = file.getInputStream()) {
      byte[] header = headStream.readNBytes(8);
      if (!matchesMagicBytes(ext, header)) {
        throw new StorageValidationException(
            "File contents do not match the declared JPG, PNG, or PDF type");
      }
    } catch (IOException failure) {
      throw new StorageValidationException("Unable to inspect uploaded proof file");
    }

    String safeModule = module.replaceAll("[^a-zA-Z0-9_-]", "");
    String normalizedExt = "jpeg".equals(ext) ? "jpg" : ext;
    String key = tenantId + "/" + safeModule + "/" + UUID.randomUUID() + "." + normalizedExt;
    Path destination = resolveSafe(key);
    try {
      Files.createDirectories(destination.getParent());
      try (InputStream body = file.getInputStream()) {
        Files.copy(body, destination, StandardCopyOption.REPLACE_EXISTING);
      }
    } catch (IOException failure) {
      throw new IllegalStateException("Failed to persist uploaded proof file", failure);
    }
    return new StoredFile(key, expectedType.toString());
  }

  @Override
  public LoadedFile load(UUID tenantId, String key) {
    if (key == null || !key.startsWith(tenantId.toString() + "/")) {
      throw new ResourceNotFoundException();
    }
    Path file = resolveSafe(key);
    if (!Files.isRegularFile(file)) {
      throw new ResourceNotFoundException();
    }
    String ext = extensionOf(file.getFileName().toString());
    MediaType mediaType = ALLOWED_TYPES.getOrDefault(ext, MediaType.APPLICATION_OCTET_STREAM);
    return new LoadedFile(new FileSystemResource(file), mediaType, file.getFileName().toString());
  }

  @Override
  public void deleteQuietly(String key) {
    if (key == null || key.isBlank()) return;
    try {
      Files.deleteIfExists(resolveSafe(key));
    } catch (IOException | RuntimeException ignored) {
    }
  }

  private Path resolveSafe(String key) {
    Path candidate = root.resolve(key).normalize();
    if (!candidate.startsWith(root)) {
      throw new StorageValidationException("Invalid storage path");
    }
    return candidate;
  }

  private static String extensionOf(String filename) {
    if (filename == null) return "";
    int dot = filename.lastIndexOf('.');
    if (dot < 0 || dot == filename.length() - 1) return "";
    return filename.substring(dot + 1).toLowerCase(Locale.ROOT);
  }

  private static boolean matchesMagicBytes(String ext, byte[] head) {
    if ("jpg".equals(ext) || "jpeg".equals(ext)) {
      return head.length >= 3
          && (head[0] & 0xFF) == 0xFF
          && (head[1] & 0xFF) == 0xD8
          && (head[2] & 0xFF) == 0xFF;
    }
    if ("png".equals(ext)) {
      return head.length >= 8
          && (head[0] & 0xFF) == 0x89
          && head[1] == 0x50
          && head[2] == 0x4E
          && head[3] == 0x47
          && head[4] == 0x0D
          && head[5] == 0x0A
          && head[6] == 0x1A
          && head[7] == 0x0A;
    }
    if ("pdf".equals(ext)) {
      return head.length >= 5
          && head[0] == '%'
          && head[1] == 'P'
          && head[2] == 'D'
          && head[3] == 'F'
          && head[4] == '-';
    }
    return false;
  }
}
