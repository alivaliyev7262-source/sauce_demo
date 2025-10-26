// Jenkinsfile
pipeline {
  agent any
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Start App') {
      steps {
        sh 'npm run start:test &'
        sh 'npx wait-on http://localhost:3000'
      }
    }
    stage('E2E') {
      steps {
        sh 'npx cypress run --browser chrome --reporter cypress-mochawesome-reporter'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'cypress/videos/**,cypress/screenshots/**,mochawesome-report/**', fingerprint: true
      junit 'cypress/results/*.xml'
    }
  }
}
