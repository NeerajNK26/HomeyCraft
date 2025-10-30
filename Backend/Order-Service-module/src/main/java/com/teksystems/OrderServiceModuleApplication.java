 package com.teksystems;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Import;

import com.teksystems.configuration.EmailConfig;
import com.teksystems.filters.AuthorizationFilter;



@SpringBootApplication
@ComponentScan(basePackages = "com.teksystems")
@Import(EmailConfig.class)
@EnableDiscoveryClient
public class OrderServiceModuleApplication {

	public static void main(String[] args) {
		SpringApplication.run(OrderServiceModuleApplication.class, args);
		
	}
	@Bean
	public FilterRegistrationBean filterRegistrationBean()
	{
		FilterRegistrationBean<AuthorizationFilter> filterRegistrationBean=new FilterRegistrationBean<>();
		AuthorizationFilter authorizationFilter=new AuthorizationFilter();
		filterRegistrationBean.setFilter(authorizationFilter);
		filterRegistrationBean.addUrlPatterns("/orders/*");
		return filterRegistrationBean;
	}

}
