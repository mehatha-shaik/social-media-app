const User=require('../models/user');
module.exports.profile=function(req,res){
  return res.render('user_profile',{
    title:'codeial | profile'
  })
}
// Rendering Sign Up page
module.exports.signUp=function(req,res){
  return res.render('user_sign_up',{
    title:'codeial | sign up'
  })
}

// Rendering Sign In page
module.exports.signIn=function(req,res){
  return res.render('user_sign_in',{
    title:'codeial | sign In'
  })
}
// Get the sign-up data
module.exports.create=function(req,res){
  if(req.body.password!=req.body.confirm_password){
    return res.redirect('back');
  }
  User.findOne({email:req.body.email}, function(err,user){
    if(err){console.log('Invalid email'); return;}
    if(!user){
      User.create(req.body, function(err, user){
        if(err){console.log('Invalid email'); return;}
        return res.redirect('./users/sign-in');
      });
    }
  });
}
//Sign-in process which incudes Authentification

