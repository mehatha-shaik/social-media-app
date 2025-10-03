const express= require('express');
const app=express();
const port=8000;
const expressLayouts=require('express-ejs-layouts');
const db=require('./config/mongoose');
const cookieParser=require('cookie-parser');

app.use(express.static('./assets'));
app.use(expressLayouts);
app.use(express.urlencoded());
app.use(cookieParser);

//extra styles & scripts from subpages into the layout
app.set('layout extraStyles', true);
app.set('layout extraStyles', true);
// use express router
app.use('/', require('./routes/index'));

// set view engine
app.set('view engine','ejs');
app.set('views','./views');


app.listen(port, function(err){
  if(err){
    console.log(`Error in running the server: ${err}`);
    return;
  }
  console.log(`Server is running on port: ${port}`);
});