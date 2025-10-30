package com.login.util;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import java.time.Instant;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.Map;

public class JWTUtil {
	
    private  JWTUtil()
    {}

    public static Map<String,String> generateToken(String email)
    {
        Date tokenCreationDate=new Date();
        Date expiration=Date.from(Instant.now().plusSeconds(3000));
        String token= Jwts.builder()
                .setSubject(email) //claims
                .setIssuedAt(tokenCreationDate)
                .setExpiration(expiration)
                .signWith(SignatureAlgorithm.HS256,"SecretKey")
                .compact();

        Map<String,String> tokenwithMessage=new LinkedHashMap<>();

        tokenwithMessage.put("token",token);

        tokenwithMessage.put("message","User has been successfully logged in...");

        return tokenwithMessage;
    }
    public static Map<String,String> generateToken(Integer sellerId)
    {
        Date tokenCreationDate=new Date();
        Date expiration=Date.from(Instant.now().plusSeconds(300));
        String token= Jwts.builder()
                .setSubject(sellerId.toString()) //claims
                .setIssuedAt(tokenCreationDate)
                .setExpiration(expiration)
                .signWith(SignatureAlgorithm.HS256,"SecretKey")
                .compact();

        Map<String,String> tokenwithMessage=new LinkedHashMap<>();

        tokenwithMessage.put("token",token);

        tokenwithMessage.put("message","User has been successfully logged in...");

        return tokenwithMessage;
    }

}
