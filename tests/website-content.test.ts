import assert from "node:assert/strict";
import test from "node:test";
import { createPageTranslator, mediaReferenceSchema, parseWebsiteValues, validateWebsiteValue, websiteFields, websitePages } from "../src/lib/website-content";
test("every editable default is valid and all identifiers are unique",()=>{
 for(const page of websitePages){
  const fields=websiteFields[page.id];
  assert.equal(new Set(fields.map(x=>x.id)).size,fields.length);
  for(const field of fields)assert.equal(validateWebsiteValue(field,field.defaultValue),field.defaultValue,field.id);
 }
});
test("website editor overrides a heading without losing the approved fallback",()=>{
 const title=websiteFields.home.find(f=>f.defaultValue==="Technology built to help")!;
 const values=parseWebsiteValues("home",{fields:{[title.id]:"A better business starts here",arbitrary_key:"discard"}});
 assert.deepEqual(values,{[title.id]:"A better business starts here"});
 assert.equal(createPageTranslator("home",values).text(title.defaultValue),"A better business starts here");
 assert.equal(createPageTranslator("home",{}).text(title.defaultValue),title.defaultValue);
});
test("published image slots only accept a library UUID or the original image",()=>{
 const image=websiteFields.home.find(f=>f.kind==="image")!;
 const id="2a92ee8c-e034-4b99-93c8-66061f591c92";
 assert.equal(validateWebsiteValue(image,"https://evil.example/a.svg"),null);
 assert.equal(validateWebsiteValue(image,"/api/private"),null);
 assert.equal(validateWebsiteValue(image,"media:invalid"),null);
 assert.ok(mediaReferenceSchema.safeParse("media:"+id).success);
 const values=parseWebsiteValues("home",{fields:{[image.id]:"media:"+id}});
 assert.equal(createPageTranslator("home",values).image(image.defaultValue),"/api/site-image/home/"+image.id+"/"+id);
 assert.equal(createPageTranslator("home",{}).image(image.defaultValue),image.defaultValue);
});
test("unsafe links and invalid page content are rejected",()=>{
 const link=websiteFields.portfolio.find(f=>f.kind==="url")!;
 assert.equal(validateWebsiteValue(link,"javascript:alert(1)"),null);
 assert.equal(validateWebsiteValue(link,"http://example.com"),null);
 assert.equal(validateWebsiteValue(link,"https://example.com"),"https://example.com");
 assert.deepEqual(parseWebsiteValues("about",{fields:{unknown:"injected"}}),{});
});
