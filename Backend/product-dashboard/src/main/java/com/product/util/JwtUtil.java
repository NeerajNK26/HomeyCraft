package com.product.util;

import io.jsonwebtoken.Claims;

import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.io.Decoders;
//import io.jsonwebtoken.security.Keys;

import java.security.Key;

public class JwtUtil {

    private static String secretKey="123sadfasdfasdfasdfasdfasdfasdfasdfasdfas124123235";
    private  JwtUtil()
    {}

    public static Claims validateToken(String token)
    {

        System.out.println("Inside JWT" + token);

      Claims  payload= Jwts.parser()
              .setSigningKey("SecretKey")
              .parseClaimsJws(token)
              .getBody();
        System.out.println("Inside JWT" + payload);
        return  payload;

    }

}
