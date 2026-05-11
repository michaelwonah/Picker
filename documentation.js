const swagger = require('swagger-jsdoc');
const options = {
    definition: {
        openapi: "3.0.0",
        info:{
            title: "Spliter",
            version: "1.0.0",
            description: "A simple expense splitting app"
        },
        servers:[
            {
                url:"http://localhost:7070",
                description: "A simple expense splitting app"
            }
        ]
    },
    apis:[
        "./docs/user.yaml"
        ]
}

module.exports = swagger(options)