package my.baiti.common.storage;

import java.util.UUID;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
  record StoredFile(String key, String contentType) {}

  record LoadedFile(Resource resource, MediaType mediaType, String filename) {}

  StoredFile store(UUID tenantId, String module, MultipartFile file);

  LoadedFile load(UUID tenantId, String key);

  void deleteQuietly(String key);
}
