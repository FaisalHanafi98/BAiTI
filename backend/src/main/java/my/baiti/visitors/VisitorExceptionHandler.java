package my.baiti.visitors;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import my.baiti.common.ApiError;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice(assignableTypes = {PreRegistrationController.class, VisitorController.class})
public class VisitorExceptionHandler {
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ApiError> invalidFields(
      HttpServletRequest request, MethodArgumentNotValidException failure) {
    return ApiError.response(
        request,
        400,
        "Invalid request",
        failure.getBindingResult().getFieldErrors().stream()
            .map(error -> new ApiError.InvalidField(error.getField(), error.getDefaultMessage()))
            .toList());
  }

  @ExceptionHandler({
    HttpMessageNotReadableException.class,
    MethodArgumentTypeMismatchException.class
  })
  public ResponseEntity<ApiError> invalidRequest(HttpServletRequest request) {
    return ApiError.response(request, 400, "Invalid request");
  }

  @ExceptionHandler(VisitorQueryException.class)
  public ResponseEntity<ApiError> invalidQuery(
      HttpServletRequest request, VisitorQueryException failure) {
    return ApiError.response(
        request,
        400,
        "Invalid request",
        List.of(new ApiError.InvalidField(failure.field(), failure.getMessage())));
  }

  @ExceptionHandler(VisitorConflictException.class)
  public ResponseEntity<ApiError> domainConflict(
      HttpServletRequest request, VisitorConflictException failure) {
    var errors =
        failure.field() == null
            ? List.<ApiError.InvalidField>of()
            : List.of(new ApiError.InvalidField(failure.field(), failure.getMessage()));
    return ApiError.response(request, 409, failure.getMessage(), errors);
  }
}
