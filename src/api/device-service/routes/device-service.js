'use strict';

/**
 * device-service router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::device-service.device-service');
