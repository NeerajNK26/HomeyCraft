FROM openjdk:21-jdk
EXPOSE 9500
ARG JAR_FILE=target/*.jar
COPY ${JAR_FILE} review-service.jar
ENTRYPOINT ["java", "-jar", "/review-service.jar"]