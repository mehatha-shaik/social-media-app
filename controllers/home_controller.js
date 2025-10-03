//everything in nodejs is private, to make this funcs to use outside we need to export
//This file is like a bag of controller functions

module.exports.home=function(req,res){
  res.render('home',{
    title:"Hello"
  })

}

