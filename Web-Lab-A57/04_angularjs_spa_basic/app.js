var app = angular.module("basicSpaApp", ["ngRoute"]);

app.config(function ($routeProvider) {
  $routeProvider
    .when("/home", {
      template: "<h2>Home</h2><p>Welcome to the AngularJS SPA home page.</p>"
    })
    .when("/about", {
  template: `
    <div style="padding:15px;">
      <h2>About Me</h2>
      <p><strong>Name:</strong> Chinmay Nagap</p>
      <p><strong>Role:</strong> Software Developer / Student</p>
      <p><strong>Description:</strong> This application demonstrates basic routing in AngularJS using ngRoute.</p>
    </div>
  `
})
    .when("/contact", {
      template: "<h2>Contact</h2><p>Email: chinmaynagap@gmail.com</p>"
    })
    .otherwise({
      redirectTo: "/home"
    });
});
