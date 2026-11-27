package my.baiti.facilities;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import my.baiti.common.ApiError;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice(assignableTypes = {FacilityController.class, BookingController.class})
public class FacilityExceptionHandler {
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

  @ExceptionHandler(FacilityQueryException.class)
  public ResponseEntity<ApiError> invalidQuery(
      HttpServletRequest request, FacilityQueryException failure) {
    return ApiError.response(
        request,
        400,
        "Invalid request",
        List.of(new ApiError.InvalidField(failure.field(), failure.getMessage())));
  }

  @ExceptionHandler(FacilityConflictException.class)
  public ResponseEntity<ApiError> domainConflict(
      HttpServletRequest request, FacilityConflictException failure) {
    var errors =
        failure.field() == null
            ? List.<ApiError.InvalidField>of()
            : List.of(new ApiError.InvalidField(failure.field(), failure.getMessage()));
    return ApiError.response(request, 409, failure.getMessage(), errors);
  }

  @ExceptionHandler(DataIntegrityViolationException.class)
  public ResponseEntity<ApiError> conflict(
      HttpServletRequest request, DataIntegrityViolationException failure) {
    for (Throwable cause = failure.getCause(); cause != null; cause = cause.getCause()) {
      if (cause instanceof ConstraintViolationException constraint) {
        if ("uq_facilities_tenant_name".equals(constraint.getConstraintName())) {
          return ApiError.response(
              request,
              409,
              "A facility with this name already exists",
              List.of(
                  new ApiError.InvalidField("name", "A facility with this name already exists")));
        }
        if ("uq_facility_bookings_slot".equals(constraint.getConstraintName())) {
          return ApiError.response(
              request,
              409,
              "SLOT_TAKEN",
              List.of(new ApiError.InvalidField("timeSlot", "SLOT_TAKEN")));
        }
        if ("23503".equals(constraint.getSQLState()) && "DELETE".equals(request.getMethod())) {
          return ApiError.response(request, 409, "Other records still reference this resource");
        }
        if ("23503".equals(constraint.getSQLState())) {
          return ApiError.response(request, 409, "A referenced record changed during the request");
        }
        break;
      }
    }
    throw failure;
  }
}
