/// <reference path="./global.d.ts" />
// @ts-check
//
// The lines above enable type checking for this file. Various IDEs interpret
// the @ts-check and reference directives. Together, they give you helpful
// autocompletion when implementing this exercise. You don't need to understand
// them in order to use it.
//
// In your own projects, files, and code, you can play with @ts-check as well.

export class TranslationService {
  /**
   * Creates a new service
   * @param {ExternalApi} api the original api
   */
  constructor(api) {
    this.api = api;
  }

  /**
   * Attempts to retrieve the translation for the given text.
   *
   * - Returns whichever translation can be retrieved, regardless the quality
   * - Forwards any error from the translation api
   *
   * @param {string} text
   * @returns {Promise<string>}
   */
  free(text) {
    return this.api.fetch(text).then((result) => result.translation);
  }

  /**
   * Batch translates the given texts using the free service.
   *
   * - Resolves all the translations (in the same order), if they all succeed
   * - Rejects with the first error that is encountered
   * - Rejects with a BatchIsEmpty error if no texts are given
   *
   * @param {string[]} texts
   * @returns {Promise<string[]>}
   */
  batch(texts) {
    return new Promise((resolve, reject) => {
      if (texts.length === 0) {
        reject(new BatchIsEmpty());
        return;
      }
      const promises = texts.map(text => this.free(text));
      Promise.all(promises).then((result) => {
        resolve(result);
      })
        .catch((error) => {
          reject(error);
        });
    });
  }

  /**
   * Requests the service for some text to be translated.
   *
   * Note: the request service is flaky, and it may take up to three times for
   *       it to accept the request.
   *
   * @param {string} text
   * @returns {Promise<void>}
   */
  request(text) {
    let attempt = 0;
    const MAX_ATTEMPT = 3;
    const api = this.api;

    return new Promise((resolve, reject) => {
      function requestService() {
        attempt++;
        api.request(text, (error) => {
          if (error) {
            if (attempt < MAX_ATTEMPT) {
              requestService();
            }
            else {
              reject(error);
            }
          }
          else {
            resolve();
          }
        });
      }
      requestService();
    });
  }

  /**
   * Retrieves the translation for the given text
   *
   * - Rejects with an error if the quality can not be met
   * - Requests a translation if the translation is not available, then retries
   *
   * @param {string} text
   * @param {number} minimumQuality
   * @returns {Promise<string>}
   */
  async premium(text, minimumQuality) {
    try {
      const { translation, quality } = await this.api.fetch(text);
      if (quality < minimumQuality) {
        throw new QualityThresholdNotMet(text);
      }
      return translation;
    } catch (error) {
      if (error.constructor.name === 'NotAvailable' || error.name === 'NotAvailable') {
        await this.request(text);

        const { translation, quality } = await this.api.fetch(text);
        if (quality < minimumQuality) {
          throw new QualityThresholdNotMet(text);
        }
        return translation;
      }
      throw error;
    }
  }
}

/**
 * This error is used to indicate a translation was found, but its quality does
 * not meet a certain threshold. Do not change the name of this error.
 */
export class QualityThresholdNotMet extends Error {
  /**
   * @param {string} text
   */
  constructor(text) {
    super(
      `
The translation of ${text} does not meet the requested quality threshold.
    `.trim(),
    );

    this.text = text;
  }
}

/**
 * This error is used to indicate the batch service was called without any
 * texts to translate (it was empty). Do not change the name of this error.
 */
export class BatchIsEmpty extends Error {
  constructor() {
    super(
      `
Requested a batch translation, but there are no texts in the batch.
    `.trim(),
    );
  }
}
