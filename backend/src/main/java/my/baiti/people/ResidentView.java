package my.baiti.people;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(oneOf = {ResidentResponse.class, GuardResidentResponse.class})
public sealed interface ResidentView permits ResidentResponse, GuardResidentResponse {}
