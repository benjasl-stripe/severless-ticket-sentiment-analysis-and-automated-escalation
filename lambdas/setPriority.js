const axios = require('axios')
exports.handler = async (event) => {

    var newEscalate = event.priority;
    switch(newEscalate){
        case "":
        case null:
            newEscalate = 'normal';
            break;
        case "normal":
            newEscalate = 'high';
            break;
        case "high":
            newEscalate = 'urgent';
            break;
        default:
            newEscalate = 'normal';
    }
    
            try {
                const res = await axios({
                    method:"put",
                    url:`https://${process.env.ZenDeskDomain}.com/api/v2/tickets/${event.id}.json`,
                    auth:{
                        username: `${process.env.ZenDeskUsername}/token`,
                        password: process.env.ZenDeskPassword
                    },
                    data: { "ticket":{"priority":newEscalate,"type":"problem"}}
                });
                return  res.data.ticket;
            } catch (e) {
                console.log(e)
                return {
                    statusCode: 400,
                    body:'There was an error'
                }
            }
    }