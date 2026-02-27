pipeline {
    agent any

    environment {
        AWS_REGION = "us-east-1"
        ECR_ACCOUNT = "<YOUR_ACCOUNT_ID>"
        FRONTEND_REPO = "connect-frontend"
        BACKEND_REPO = "connect-backend"
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/YOUR_USERNAME/YOUR_REPO.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker-compose build'
            }
        }

        stage('Login to ECR') {
            steps {
                withCredentials([[$class: 'AmazonWebServicesCredentialsBinding',
                                  credentialsId: 'aws-ecr']]) {
                    sh '''
                    aws ecr get-login-password --region $AWS_REGION | \
                    docker login --username AWS --password-stdin \
                    $ECR_ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com
                    '''
                }
            }
        }

        stage('Tag & Push Images') {
            steps {
                sh '''
                docker tag connect-on-time-dropshiping_frontend:latest \
                $ECR_ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/$FRONTEND_REPO:latest

                docker tag connect-on-time-dropshiping_backend:latest \
                $ECR_ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/$BACKEND_REPO:latest

                docker push $ECR_ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/$FRONTEND_REPO:latest
                docker push $ECR_ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/$BACKEND_REPO:latest
                '''
            }
        }
    }
}