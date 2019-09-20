const axios = require('axios')
exports.handler = async (event) => {

            try {
                const res = await axios({
                    method:"post",
                    url:`https://${process.env.ZenDeskDomain}.com/api/v2/tickets/${event.id}/tags.json`,
                    auth:{
                        username: `${process.env.ZenDeskUsername}/token`,
                        password: process.env.ZenDeskPassword
                    },
                    data: {
                     "tags": ['negative']
                    }
                });
                console.log(res.data.tags)
                return {
                    statusCode: 200,
                    body: JSON.stringify(data)
                }
            } catch (e) {
                console.log(e)
                return {
                    statusCode: 400,
                    body: JSON.stringify(e)
                }
            }
    }