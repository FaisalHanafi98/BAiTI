package my.baiti.visitors;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class VisitorCodeGeneratorTest {

  @Test
  void generatesEightCharUnambiguousCodesWithoutZeroOneOOrI() {
    Set<String> seen = new HashSet<>();
    for (int i = 0; i < 200; i++) {
      String code = VisitorCodeGenerator.generateCode();
      assertThat(code).hasSize(8);
      assertThat(code).matches("^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$");
      assertThat(code).doesNotContain("0", "1", "O", "I");
      seen.add(code);
    }
    assertThat(seen.size()).isGreaterThan(195);
  }
}
