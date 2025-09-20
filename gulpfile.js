const gulp = require("gulp");
const nunjucksRender = require("gulp-nunjucks-render");
const connect = require("gulp-connect");
const htmlmin = require("gulp-htmlmin");
const cleanCSS = require("gulp-clean-css");

// Compile Nunjucks templates into HTML
function templates() {
  return gulp.src("src/templates/*.njk")
    .pipe(nunjucksRender({ path: ["src/templates"] }))
    .pipe(htmlmin({ collapseWhitespace: true })) // optional: minify HTML
    .pipe(gulp.dest("dist"))
    .pipe(connect.reload());
}

// Copy & minify CSS
function styles() {
  return gulp.src("src/assets/*.css")
    .pipe(cleanCSS())
    .pipe(gulp.dest("dist/assets"))
    .pipe(connect.reload());
}

// Start local server + watch files
function serve() {
  connect.server({
    root: "dist",
    livereload: true,
    port: 8080
  });

  gulp.watch("src/templates/**/*.njk", templates);
  gulp.watch("src/assets/*.css", styles);
}

// Define tasks
exports.build = gulp.series(templates, styles);
exports.serve = gulp.series(exports.build, serve);
