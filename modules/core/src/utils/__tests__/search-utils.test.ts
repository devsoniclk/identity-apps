/**
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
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

import { SearchUtils } from "../search-utils";

describe("SearchUtils.buildSearchQuery", () => {

    test("Should map a spelled-out operator to its SCIM operator", () => {
        expect(SearchUtils.buildSearchQuery("name contains john")).toBe("name co john");
        expect(SearchUtils.buildSearchQuery("name starts with john")).toBe("name sw john");
    });

    test("Should keep every word of the value when the operator is a single word", () => {
        expect(SearchUtils.buildSearchQuery("name contains mary jane watson"))
            .toBe("name co mary jane watson");
    });

    test("Should keep every word of the value when the operator is two words", () => {
        expect(SearchUtils.buildSearchQuery("name starts with john doe")).toBe("name sw john doe");
        expect(SearchUtils.buildSearchQuery("name ends with john doe")).toBe("name ew john doe");
    });

    test("Should leave a query that already uses SCIM operators untouched", () => {
        expect(SearchUtils.buildSearchQuery("name sw john doe")).toBe("name sw john doe");
        expect(SearchUtils.buildSearchQuery("name co the word contains")).toBe("name co the word contains");
        expect(SearchUtils.buildSearchQuery("name eq starts with")).toBe("name eq starts with");
    });

    test("Should leave a query without a known operator untouched", () => {
        expect(SearchUtils.buildSearchQuery("john doe")).toBe("john doe");
    });
});
