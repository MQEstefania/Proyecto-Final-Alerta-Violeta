package com.cesde.alertavioleta.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

/**
 * Utilidad para generar y validar tokens JWT simples.
 * Incluye claims: id, rol, nombre.
 */
@Component
public class JwtUtil {

    @Value("${alerta.jwt.secreto}")
    private String secreto;

    @Value("${alerta.jwt.expiracion-ms}")
    private long expiracionMs;

    private Key obtenerClave() {
        return Keys.hmacShaKeyFor(secreto.getBytes(StandardCharsets.UTF_8));
    }

    public String generarToken(Integer id, String rol, String nombre) {
        Date ahora = new Date();
        Date expira = new Date(ahora.getTime() + expiracionMs);

        return Jwts.builder()
                .setSubject(String.valueOf(id))
                .claim("rol", rol)
                .claim("nombre", nombre)
                .setIssuedAt(ahora)
                .setExpiration(expira)
                .signWith(obtenerClave(), SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims extraerClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(obtenerClave())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean esTokenValido(String token) {
        try {
            extraerClaims(token);
            return true;
        } catch (Exception ex) {
            return false;
        }
    }
}
