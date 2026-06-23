const express= require('express')
const path=require('path')
const blogs=require('../data/blogs')

// console.log("Blogs:",blogs);


const router=express.Router()


router.get('/',(req,res) =>{
    // res.sendFile(path.join(__dirname,'../views/index.html'))
    res.render('home');
})

router.get('/blog',(req,res) =>{
    // try it
    // blogs.forEach(e => {
    //     console.log(e);
    // });

    // res.sendFile(path.join(__dirname,'../views/blogHome.html'))
    res.render('blogHome',{
        blogs: blogs
    });
})

router.get('/blogpost/:slug', (req, res) => {
    let myBlog = blogs.find(
        e => e.slug === req.params.slug
    );

    res.render('blogpage', {
        title: myBlog.title,
        content: myBlog.content
    });
});

module.exports = router
