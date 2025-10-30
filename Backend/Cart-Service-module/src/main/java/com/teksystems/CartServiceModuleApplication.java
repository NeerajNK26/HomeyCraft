package com.teksystems;

import org.springframework.boot.SpringApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;

import com.teksystems.filter.AuthorizationFilter;

@SpringBootApplication
@ComponentScan(basePackages ="com.teksystems")
@EnableDiscoveryClient
public class CartServiceModuleApplication {

	public static void main(String[] args) {
		SpringApplication.run(CartServiceModuleApplication.class, args);
		
	}
	@Bean
	public FilterRegistrationBean filterRegistrationBean()
	{
		FilterRegistrationBean<AuthorizationFilter> filterRegistrationBean=new FilterRegistrationBean<>();
		AuthorizationFilter authorizationFilter=new AuthorizationFilter();
		filterRegistrationBean.setFilter(authorizationFilter);
		filterRegistrationBean.addUrlPatterns("/cart/*");
		return filterRegistrationBean;
	}

}
