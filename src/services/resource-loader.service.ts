import { Injectable } from '@angular/core';

import * as externalInterface from 'principleware-fe-dependencies';
import { replace } from 'principleware-fe-utilities/dist';

import { loadJsonUriP } from 'principleware-fe-data/src/net/curl';
import { I18n } from 'principleware-fe-data/src/i18n/dict';
import { ResourceLoader } from 'principleware-fe-data/src/i18n/resource-loader';

import {
    ISlidingExpireCache
} from 'principleware-fe-data/src/cache/sliding-expire-cache.interface';
import {
    SlidingExpirationCache
} from 'principleware-fe-data/src/cache/sliding-expiration-cache';

const _ = externalInterface.underscore;

interface ILangOptionEntry {
    code: string;
    text: string;
}

/**
 * Verify if the given lang is valid. If the given lang is not valid,
 * this function returns a default one.
 * @private
 * @function validate
 * @param {Object} options The avaliable lang options.
 * @param {String} lang The requested lang code.
 * @returns {String} Verified lang code. 
 */
function validate(options: Array<ILangOptionEntry>, code: string) {
    let lang = code || 'en-us';
    const entry = _.find(options, e => e.code.substring(0, 2) === lang.substring(0, 2));
    if (entry) {
        lang = entry.code;
    }

    return lang;
}


@Injectable()
export class ResourceLoaderService {

    private _resourceLoader: ResourceLoader;

    ResourceLoaderService() {
        const cache = new SlidingExpirationCache<any>(3 * 60, 5 * 60);
        this._resourceLoader = new ResourceLoader(cache);
    }

    public get resourceLoader() {
        return this._resourceLoader;
    }

    /**
     * Loads the dictionary for the given lang code.
     * @function loadPromise
     * @param {String} langCode The requested language code.
     * @param {String}[] filter The optional language code which we are not interested in.
     * @returns {Promise} The promise with the state of the loaded language dictionary.
     * @throws {Error}  
     */
    loadPromise(langCode: string, filter: string) {
        const resourceLoader = this._resourceLoader;
        return resourceLoader.getPromise<string>('lang.options', id => id)
            .then(function(resolvedOptionsUrl) {
                return loadJsonUriP(resolvedOptionsUrl);
            })
            .then(function(resolvedOptions) {
                return validate(resolvedOptions, langCode);
            })
            .then(function(resolvedLangCode) {
                if (resolvedLangCode === filter) {
                    throw new Error('Loading the current language: ' + resolvedLangCode);
                }
                return resolvedLangCode;
            })
            .then(function(filteredLangCode) {
                langCode = filteredLangCode;
                return resourceLoader.getPromise<string>('lang.urlTmpl', id => id);
            })
            .then(function(resolvedUrlTmpl) {
                return replace(resolvedUrlTmpl, { code: langCode });
            })
            .then(function(resolvedUrl) {
                return loadJsonUriP(resolvedUrl);
            })
            .then(function(resolvedData) {
                I18n.add(resolvedData.code, resolvedData.items);
                I18n.recycleOthers(resolvedData.code);
                return resolvedData;
            });
    }

    /**
     * Load lang options
     * @function loadOptionPromise
     * @returns {Promise} 
     */
    loadOptionPromise() {
        return this._resourceLoader.getPromise('lang.options', id => id)
            .then(function(resolvedOptionsUrl) {
                return loadJsonUriP(resolvedOptionsUrl);
            });
    }
}
