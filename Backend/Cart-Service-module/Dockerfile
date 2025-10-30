FROM openjdk:21-jdk
EXPOSE 9200
ARG JAR_FILE=target/*.jar
COPY ${JAR_FILE} cart-service.jar
ENTRYPOINT ["java", "-jar", "/cart-service.jar"]