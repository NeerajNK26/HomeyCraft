FROM openjdk:21-jdk
EXPOSE 9000
ARG JAR_FILE=target/*.jar
COPY ${JAR_FILE} product-service.jar
ENTRYPOINT ["java", "-jar", "/product-service.jar"]