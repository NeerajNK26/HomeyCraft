FROM openjdk:21-jdk
EXPOSE 9100
ARG JAR_FILE=target/*.jar
COPY ${JAR_FILE} login-service.jar
ENTRYPOINT ["java", "-jar", "/login-service.jar"]