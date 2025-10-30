FROM openjdk:21-jdk
EXPOSE 9300
ARG JAR_FILE=target/*.jar
COPY ${JAR_FILE} order-service.jar
ENTRYPOINT ["java", "-jar", "/order-service.jar"]