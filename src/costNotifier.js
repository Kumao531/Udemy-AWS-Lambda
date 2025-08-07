import pkg1 from '@slack/webhook';
const { IncomingWebhook } = pkg1;

import moment from 'moment';

export async function handler(event, context) {
  const now = moment();

  const start = now.format('YYYY-MM-01');
  const end = now.add(1, 'months').format('YYYY-MM-01');

  // console.log(start);
  // console.log(end);

  const ce = new AWS.CostExplorer({region: 'us-east-1'});


  // const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
  // const slackWebhook = new IncomingWebhook(slackWebhookUrl);
  // await slackWebhook.send('Hello Slack Webhook!');
}
