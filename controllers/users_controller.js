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