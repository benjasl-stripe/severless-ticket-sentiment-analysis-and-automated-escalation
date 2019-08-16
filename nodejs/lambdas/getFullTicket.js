const axios = require('axios')
console.log('starting');
exports.handler = async (event) => {
            try {
                const res = await axios({
                    method:"get",
                    url:`https://${process.env.ZenDeskDomain}.com/api/v2/tickets/${event.id}.json`,
                    auth:{
                        username: `${process.env.ZenDeskUsername}/token`,
                        password: process.env.ZenDeskPassword
                    }
                });
                
                return res.data.ticket;
                
            } catch (e) {
                console.log(e)
                return {
                    statusCode: 400,
                    body: JSON.stringify(e)
                }
            }
    }