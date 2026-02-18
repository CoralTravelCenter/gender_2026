import {hostReactAppReady} from "../utils/utils.js";
import Accordion from 'accordion-js'
import "accordion-js/dist/accordion.min.css";

export default async function cards() {
  await hostReactAppReady()
  new Accordion(".accordion-container");
}
