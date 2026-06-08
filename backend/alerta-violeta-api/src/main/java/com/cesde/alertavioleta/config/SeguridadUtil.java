package com.cesde.alertavioleta.config;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

/** Obtiene id y rol del usuario autenticado desde el JWT. */
public final class SeguridadUtil {

    private SeguridadUtil() {}

    public static Integer obtenerIdUsuario() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) return null;
        try {
            return Integer.parseInt(auth.getPrincipal().toString());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public static String obtenerRol() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getAuthorities().isEmpty()) return null;
        return auth.getAuthorities().iterator().next().getAuthority();
    }

    public static boolean esAdmin() {
        return "ADMINISTRADOR".equals(obtenerRol());
    }

    public static boolean esProfesional() {
        return "PROFESIONAL".equals(obtenerRol());
    }
}
