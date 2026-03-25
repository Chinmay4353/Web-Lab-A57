var app = angular.module("advancedSpaApp", []);

app.service("BookService", function ($rootScope) {
  var books = [];

  this.list = function () {
    return books;
  };

  this.add = function (title) {
    books.push({ title: title.trim() });
    $rootScope.$broadcast("book:updated", books.length);
  };

  this.remove = function (index) {
    books.splice(index, 1);
    $rootScope.$broadcast("book:updated", books.length);
  };
});

app.controller("MainController", function ($scope, BookService, $filter) {
  var vm = this;
  vm.books = BookService.list();
  vm.newBook = "";
  vm.message = "Add a book to begin.";

  vm.addBook = function (form) {
    if (form.$invalid) {
      vm.message = "Please fix validation errors.";
      return;
    }

    var cleanedBook = $filter("uppercase")(vm.newBook.trim());
    BookService.add(cleanedBook);
    vm.newBook = "";
    form.$setPristine();
    form.$setUntouched();
  };

  vm.removeBook = function (index) {
    BookService.remove(index);
  };

  vm.bookCount = function () {
    return vm.books.length;
  };

  $scope.$on("book:updated", function (_event, count) {
    vm.message = "Book list updated. Total books: " + count;
  });
});