const {defineConfig} = require('cypress')

module.exports = defineConfig({
    e2e: {
        baseUrl : "https://petstore.swagger.io/v2",
        specPattern : "cypress/support/e2e",
        supportFile : false,
    },
    env:{
        "username" : "Paul",
        "password" : "12345",
        "baseUrl" : "https://petstore.swagger.io/v2"
    }
})