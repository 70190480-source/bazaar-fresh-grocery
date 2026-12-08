pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'bazaar-fresh-grocery'
        CONTAINER_NAME = 'bazaar-fresh-grocery-web'
        HOST_PORT      = '80'
        TEST_PORT      = '8085'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Files') {
            steps {
                sh '''
                    test -f index.html
                    test -f styles.css
                    test -f script.js
                    test -f Dockerfile
                    echo "All required static storefront files verified."
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh """
                    docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .
                """
            }
        }

        stage('Smoke Test Container') {
            steps {
                sh """
                    docker rm -f ${CONTAINER_NAME}-test || true
                    docker run -d --name ${CONTAINER_NAME}-test -p ${TEST_PORT}:80 ${IMAGE_NAME}:${BUILD_NUMBER}
                    sleep 2
                    curl -fsS http://localhost:${TEST_PORT}/ | grep -q "Bazaar Fresh"
                    docker rm -f ${CONTAINER_NAME}-test
                """
            }
        }

        stage('Deploy Container') {
            steps {
                sh """
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        --restart unless-stopped \
                        -p ${HOST_PORT}:80 \
                        ${IMAGE_NAME}:latest
                """
            }
        }
    }

    post {
        always {
            sh "docker rm -f ${CONTAINER_NAME}-test || true"
        }
        success {
            echo "Deployment succeeded: ${IMAGE_NAME}:${BUILD_NUMBER} is live on port ${HOST_PORT}."
        }
        failure {
            echo "Pipeline failed for ${IMAGE_NAME}:${BUILD_NUMBER}. Check stage logs above."
        }
    }
}
