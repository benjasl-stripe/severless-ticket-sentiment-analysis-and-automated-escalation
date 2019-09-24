var AWS = require('aws-sdk');
var comprehend = new AWS.Comprehend({apiVersion: '2017-11-27'});        

exports.handler = async(event, context) => {
    const subject = event;
    var params =    {  LanguageCode: 'en', /* required */
                        Text: subject /* required */
    }
    try {
        var data = await comprehend.detectSentiment(params).promise();
        data.escalate=0
    }
    catch (err) {
        console.log(err);
        return err;
    }
    console.log(data)
    return data;
};