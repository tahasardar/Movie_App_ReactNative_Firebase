export default function HTML(url) {
    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title></title>
    </head>
    <body style="background:black;">
    <iframe width="100%" style="height:98vh;" src="${url}" frameborder="0"></iframe>
    </body>
    </html>
    `;
    return html;
}