'use strict';

/**
 * customerlist service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::customerlist.customerlist');
