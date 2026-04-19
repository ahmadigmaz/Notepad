Initialise a project
install express in the project
install ejs from npm
setup ejs as a middleware for view engine - app.set("view engine", "ejs");

setting up public static files
dynamic routing
how to get data coming from frontend at backend route.


Steps to do it all:
1)First we need to install ejs package from npm
2)setup ejs like this - app.set("view engine", "ejs"); This will help to act html files as ejs files
3)Create public folder inside public folder make three another folder - images, javascripts and stylesheets
4)Create views folders and inside It craete index.ejs file and then paste the html boilerplate inside it
5)After that link the style.css  and script.js file which you have created inside stylesheets and javascripts respectively
6)If you make a route dynamic add a coloumn whatever part ypu want to make a dynamic;


----------------------------------------------------------------------------------------------------------------------------
CODE                         Database
----------------------------------------------------------------------------------------------------------------------------
mongoose.connect    ->         database
model create        ->         collection
CREATE code         ->         document
