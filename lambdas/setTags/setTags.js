const axios = require('axios')
exports.handler = async (event) => {

            try {
                const response = await axios({
                    method:"post",
                    url:`https://${process.env.ZenDeskDomain}.com/api/v2/tickets/${event.id}/tags.json`,
                    auth:{
                        username: `${process.env.ZenDeskUsername}/token`,
                        password: process.env.ZenDeskPassword
                    },
                    data: {
                     "tags": ['negative']
                    }
                })
                const results = response.data
                return {
                    statusCode: 200,
                    body: results
                }
            } catch (err) {
		        console.error(err)
	        }
    }