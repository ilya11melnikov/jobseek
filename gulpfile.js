const { src, dest, watch, parallel, series } = require('gulp');

const sass = require('gulp-dart-sass');
const fileinclude = require('gulp-file-include');
const cfg = require('./package.json').config;
const csso = require('gulp-csso');
const concat = require('gulp-concat');
const autoprefixer = require('gulp-autoprefixer');
const browserSync = require('browser-sync').create();
const terser = require('gulp-terser');

const browserslist = ['> 1%, last 3 versions, not dead'];

// --- helpers ---
function bsStream() {
	// чтобы не падало, если вдруг BrowserSync ещё не активен
	return browserSync.active ? browserSync.stream({ once: true }) : require('stream').PassThrough({ objectMode: true });
}

function bsReload(done) {
	if (browserSync.active) browserSync.reload();
	done();
}

// ===== HTML =====
function html() {
	return src([cfg.srcDir + '/*.html'])
		.pipe(
			fileinclude({
				prefix: '@@',
				basepath: '@file',
			})
		)
		.pipe(dest(cfg.outputDir))
		.pipe(bsStream());
}

// ===== STYLES =====
function styles() {
	return src(cfg.srcDir + '/scss/**/*.{scss,sass}', { sourcemaps: true })
		.pipe(
			sass({
				outputStyle: 'expanded',
				silenceDeprecations: ['legacy-js-api'],
			}).on('error', sass.logError)
		)
		.pipe(
			autoprefixer({
				overrideBrowserslist: browserslist,
			})
		)
		.pipe(dest(cfg.outputDir + 'css', { sourcemaps: '.' }))
		.pipe(bsStream());
}

// ===== MINIFIED STYLES =====
function stylesMin() {
	return src(cfg.srcDir + '/scss/**/*.{scss,sass}', { sourcemaps: false })
		.pipe(
			sass({
				outputStyle: 'compressed',
				silenceDeprecations: ['legacy-js-api'],
			}).on('error', sass.logError)
		)
		.pipe(
			autoprefixer({
				overrideBrowserslist: browserslist,
			})
		)
		.pipe(csso())
		.pipe(dest(cfg.outputDir + 'css'));
}

// ===== SCRIPTS =====
function scripts() {
	return src(cfg.srcDir + '/js/**/*.js')
		.pipe(concat('script.min.js'))
		.pipe(terser())
		.pipe(dest(cfg.outputDir + 'js'))
		.pipe(bsStream());
}

// ===== IMAGES =====
function imageSync() {
	return src(cfg.srcDir + '/imgs/**/*', { encoding: false })
		.pipe(dest(cfg.outputDir + 'imgs'))
		.pipe(bsStream());
}

// ===== BROWSER SYNC =====
function browsersync(done) {
	browserSync.init({
		server: { baseDir: cfg.outputDir },
		notify: false,
	});
	done();
}

// ===== WATCH =====
function watching() {
	watch([cfg.srcDir + '/scss/**/*.{scss,sass}'], styles);
	watch([cfg.srcDir + '/js/**/*.js'], series(scripts, bsReload));
	watch([cfg.srcDir + '/**/*.html'], series(html, bsReload));
	watch([cfg.srcDir + '/imgs/**/*'], series(imageSync, bsReload));
}

// ===== PRETTIER =====
async function loadPrettier() {
	const prettier = await import('gulp-prettier');
	return prettier.default;
}

async function pretty() {
	const prettier = await loadPrettier();
	return src(['src/**/*', '!src/imgs/**/*'])
		.pipe(prettier())
		.pipe(dest('src'));
}

// ===== EXPORT TASKS =====
exports.format = pretty;
exports.cssmin = stylesMin;

// Важно: сначала сборка, потом сервер + watch
const buildDev = parallel(html, styles, scripts, imageSync);
exports.default = series(buildDev, parallel(browsersync, watching));

exports.build = parallel(html, stylesMin, scripts, imageSync);
