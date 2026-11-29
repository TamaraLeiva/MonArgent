package com.monargent.backend.dto.auth;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {

    @NotBlank
    @Size(max = 100)
    private String name;

    @NotBlank
    @Email
    @Size(max = 150)
    private String email;

    @NotNull(message = "Debés aceptar los Términos y Condiciones")
    @AssertTrue(message = "Debés aceptar los Términos y Condiciones")
    private Boolean termsAccepted;

    @NotNull(message = "Debés aceptar la Política de Privacidad")
    @AssertTrue(message = "Debés aceptar la Política de Privacidad")
    private Boolean privacyAccepted;
}