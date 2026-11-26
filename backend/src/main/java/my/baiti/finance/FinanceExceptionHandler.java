package my.baiti.finance;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import my.baiti.common.ApiError;
import my.baiti.common.storage.StorageValidationException;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.multipart.MultipartException;

@RestControllerAdvice(
    assignableTypes = {
      PaymentMethodController.class,
      BillController.class,
      PaymentController.class
    })
public class FinanceExceptionHandler {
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
    MethodArgumentTypeMismatchException.class,
    MultipartException.class,
    MaxUploadSizeExceededException.class
  })
  public ResponseEntity<ApiError> invalidRequest(HttpServletRequest request) {
    return ApiError.response(request, 400, "Invalid request");
  }

  @ExceptionHandler(StorageValidationException.class)
  public ResponseEntity<ApiError> invalidUpload(
      HttpServletRequest request, StorageValidationException failure) {
    return ApiError.response(
        request,
        400,
        failure.getMessage(),
        List.of(new ApiError.InvalidField("proof", failure.getMessage())));
  }

  @ExceptionHandler(FinanceQueryException.class)
  public ResponseEntity<ApiError> invalidQuery(
      HttpServletRequest request, FinanceQueryException failure) {
    return ApiError.response(
        request,
        400,
        "Invalid request",
        List.of(new ApiError.InvalidField(failure.field(), failure.getMessage())));
  }

  @ExceptionHandler(FinanceConflictException.class)
  public ResponseEntity<ApiError> domainConflict(
      HttpServletRequest request, FinanceConflictException failure) {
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
        if ("uq_payment_methods_tenant_name".equals(constraint.getConstraintName())) {
          return ApiError.response(
              request,
              409,
              "A payment method with this name already exists",
              List.of(
                  new ApiError.InvalidField(
                      "name", "A payment method with this name already exists")));
        }
        if ("uq_bills_unit_month_type".equals(constraint.getConstraintName())) {
          return ApiError.response(
              request,
              409,
              "A bill for this unit, month, and type already exists",
              List.of(
                  new ApiError.InvalidField(
                      "billingMonth", "A bill for this unit, month, and type already exists")));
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
