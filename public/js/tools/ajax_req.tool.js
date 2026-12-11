import { FileLoadingError } from '../errors/load_file_error.js';
import { alertToast } from "./util.js";

/**
 *  Use FileLoader objects to load or include file content in your code
 */
export class AjaxRequest {

    #xhttp = new XMLHttpRequest();

    /**
     * Load html snippets from file
     * @param {String} url The url that serve the file
     * @param {Node} eventTarget The target that receive the event once the data is ready
     * @param {Node} node The node that will contains the loaded data
     */
    loadHtml(url, eventTarget, node) {
        // Listen to XMLHttpRequest status change
        this.#xhttp.onreadystatechange = () => {
            // 0: request not initialized
            // 1: server connection established
            // 2: request received
            // 3: processing request
            // 4: request finished and response is ready

            // when user want to signal the end of the request and send the response through an event             
            if (this.#xhttp.readyState === 4 && this.#xhttp.status === 200 && !node) {                
                eventTarget.dispatchEvent(new CustomEvent('file-loaded', { detail: { data: this.#xhttp.responseText } }));
                this.#xhttp.onreadystatechange = null;
                // when user want to directly load the request response in the destination node
            } else if (this.#xhttp.readyState === 4 && this.#xhttp.status === 200 && node) {
                node.innerHTML = this.#xhttp.responseText;
                this.#xhttp.onreadystatechange = null;
                // throw a new error when the request is finished but there is a problem with the file
            } else if (this.#xhttp.readyState === 4 && this.#xhttp.status !== 200) {
                let error = JSON.parse(this.#xhttp.responseText);
                alertToast(error.type, error.message);
                this.#xhttp.onreadystatechange = null;
                throw new FileLoadingError(`Unable to load ressource:: status: ${this.#xhttp.status}`);
            }
        }

        // Etablish connection with the server
        this.#xhttp.open('GET', url);

        // Send request
        this.#xhttp.send()
    }

    loadEndPoint(url) {
        return new Promise((resolve, reject) => {
            this.#query('GET', null, url, this.#xhttp, () => {
                try {
                    if (this.#xhttp.status.toString().startsWith(20)) {                                                
                        resolve(JSON.parse(this.#xhttp.responseText));
                    } else {                                                
                        reject({ status: this.#xhttp.status, error: `Unable to load ressource:: status: ${this.#xhttp.status}`, errorData: JSON.parse(this.#xhttp.responseText) });
                    
                    }
                } catch (err) {                    
                    reject({
                        error: `Unable to load ressource::${err.message}`, errorData: JSON.parse({
                            type: 'danger',
                            message: 'Unknown error',
                        })
                    });
                } finally {                    
                    // Remove the ajax request listener to avoid conflict
                    this.#xhttp.onload = null;
                }
            });
        });

    }

    submitForm(url, data) {
        return new Promise((resolve, reject) => {            
            this.#query('POST', data, url, this.#xhttp, () => {
                try {                    
                    if (this.#xhttp.status.toString().startsWith(20)) {                                                
                        resolve(JSON.parse(this.#xhttp.responseText));
                    } else {                                                
                        reject({ status: this.#xhttp.status, error: `Unable to load ressource:: status: ${this.#xhttp.status}`, errorData: JSON.parse(this.#xhttp.responseText) });
                    }
                } catch (err) {
                    reject({
                        error: `Unable to load ressource::${err.message}`, errorData: JSON.parse({
                            type: 'danger',
                            message: 'Unknown error',
                        })
                    });
                } finally {                    
                    // Remove the ajax request listener to avoid conflict
                    this.#xhttp.onload = null;
                }
            });

        });
    }



    #query(method, data, url, xhttp, logics) {
        xhttp.onload = logics;        

        xhttp.open(method, url);        

        if (data) {                        
            xhttp.send(data);
        } else {            
            xhttp.send();
        }
    }

}