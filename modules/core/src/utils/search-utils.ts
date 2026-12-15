/**
 * Copyright (c) 2020, WSO2 LLC. (https://www.wso2.com). All Rights Reserved.
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * Utility class for search operations.
 */
export class SearchUtils {

    /**
     * Private constructor to avoid object instantiation from outside
     * the class.
     *
     * @hideconstructor
     */
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    private constructor() { }

    /**
     * Builds a search query once a raw search string is passed in.
     *
     * @param {string} raw - Raw search string.
     * @return {string}
     */
    public static buildSearchQuery(raw: string): string {

        const SUPPORTED_OPERATOR_ALIASES: Record<string, string[]> = {
            co: [ "contain", "contains" ],
            eq: [ "equal", "equals" ],
            ew: [ "end with", "ends with" ],
            sw: [ "start with", "starts with" ]
        };

        const parts: string[] = raw.split(" ");
        // Only the first word after the attribute can start an operator. Words
        // inside the value should not be mistaken for a second operator.
        const operatorIndex: number = parts.findIndex((part: string, index: number) => index > 0 && part !== "");

        if (operatorIndex === -1) {
            return raw;
        }

        const firstWord: string = parts[ operatorIndex ];
        const twoWords: string = [ firstWord, parts[ operatorIndex + 1 ] ].join(" ");

        for (const [ key, aliases ] of Object.entries(SUPPORTED_OPERATOR_ALIASES)) {
            if (aliases.includes(firstWord)) {
                return [ parts[ 0 ], key, parts.slice(operatorIndex + 1).join(" ") ].join(" ");
            }
            if (aliases.includes(twoWords)) {
                return [ parts[ 0 ], key, parts.slice(operatorIndex + 2).join(" ") ].join(" ");
            }
        }

        return raw;
    }
}
