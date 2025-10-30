package com.review;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;

import com.review.filter.AuthorizationFilter;

@SpringBootApplication
@EnableDiscoveryClient
public class ReviewApplication {

	public static void main(String[] args) {
		SpringApplication.run(ReviewApplication.class, args);
	}
	
	@Bean
	public FilterRegistrationBean filterRegistrationBean()
	{
		FilterRegistrationBean<AuthorizationFilter> filterRegistrationBean=new FilterRegistrationBean<>();
		AuthorizationFilter authorizationFilter=new AuthorizationFilter();

		filterRegistrationBean.setFilter(authorizationFilter);
		filterRegistrationBean.addUrlPatterns("/api/v1/*");

		return filterRegistrationBean;
	}

}
