// @ts-check

export class ArgumentError extends Error {}

export class OverheatingError extends Error {
  constructor(temperature) {
    super(`The temperature is ${temperature} ! Overheating !`);
    this.temperature = temperature;
  }
}

/**
 * Check if the humidity level is not too high.
 *
 * @param {number} humidityPercentage
 * @throws {Error}
 */
export function checkHumidityLevel(humidityPercentage) {
    if (humidityPercentage > 70){
      throw new Error('The humidity exceeded 70%');
    }
}


/**
 * Check if the temperature is not too high.
 *
 * @param {number|null} temperature
 * @throws {ArgumentError|OverheatingError}
 */
export function reportOverheating(temperature) {
// if machine exceeds 500 C, worry about Overheating
  // throws error if sensor is broken, or if machine Overheating
  // if sensor is broken, temp will be null. Throw ArgumentError
  // if temp exceeds 500 C, throw OverheatingError
    if (temperature === null){
      throw new ArgumentError('Sensor is broken');
    }
    if(temperature > 500){
      throw new OverheatingError(temperature);
    }
}
/**
 *  Triggers the needed action depending on the result of the machine check.
 *
 * @param {{
 * check: function,
 * alertDeadSensor: function,
 * alertOverheating: function,
 * shutdown: function
 * }} actions
 * @throws {ArgumentError|OverheatingError|Error}
 */
export function monitorTheMachine(actions) {
// if sensor broken, warn technician
  // if temp is high, shutdown machine if more than 600. Or turn on warning light if in 500-599 rang  
  // if new error, throws
  try{
    actions.check();
  } catch (error){
    if (error instanceof ArgumentError){
      actions.alertDeadSensor();
    } else if (error instanceof OverheatingError){
      if (error.temperature > 600) {
        actions.shutdown();
      }
      else if (error.temperature > 500){
        actions.alertOverheating();
      }
    } else{
      throw error;
    }
  }
}
