'use strict';

/**
 * device-customer service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::device-customer.device-customer');
