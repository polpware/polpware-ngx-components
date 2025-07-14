const { src, dest, parallel } = require('gulp');
const bumpversion = require('gulp-bump');

// `fs` is used instead of require to prevent caching in watch (require caches)
const fs = require('fs');

function getVersion() {
    return fs.readFileSync('./VERSION', 'utf8', function(err, data) {
        return data;
    });
};

function bump() {

    const newVer = getVersion().trim();

// bump versions on package/bower/manifest
    return src([
        './package.json',
'./projects/polpware/ngx-alert/package.json',        
'./projects/polpware/ngx-directives/package.json',
'./projects/polpware/ngx-events/package.json',
'./projects/polpware/ngx-gadgets/package.json',
'./projects/polpware/ngx-i18n/package.json',
'./projects/polpware/ngx-i18n-store/package.json',
'./projects/polpware/ngx-img-loader/package.json',
'./projects/polpware/ngx-logger/package.json',
'./projects/polpware/ngx-model/package.json',
'./projects/polpware/ngx-mvc/package.json',
'./projects/polpware/ngx-net-crud/package.json',
'./projects/polpware/ngx-noty/package.json',
'./projects/polpware/ngx-pipes/package.json',
'./projects/polpware/ngx-reactive-table/package.json',
'./projects/polpware/ngx-rxjs/package.json',
'./projects/polpware/ngx-spinner/package.json',
'./projects/polpware/ngx-wizard/package.json'
        
    ])
        .pipe(bumpversion({
            version: newVer
        }))
        .pipe(dest(function(x) {
            return x.base;
        }));
}

exports.bump = bump;
exports.default = bump;
