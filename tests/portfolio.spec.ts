import {test,expect,type Page} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const viewports=[[1440,900],[1280,800],[768,1024],[390,844],[320,740]] as const;
const axe=(page:Page)=>new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
async function loadVisibleMedia(page:Page){
  const pictures=page.locator('main img:visible');
  for(let i=0;i<await pictures.count();i++){
    const picture=pictures.nth(i);await picture.scrollIntoViewIfNeeded();
    await expect(picture).toHaveJSProperty('complete',true,{timeout:30000});
    expect(await picture.evaluate((image:HTMLImageElement)=>image.naturalWidth)).toBeGreaterThan(0);
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
}

test('home: every section renders without overflow at every viewport',async({page})=>{
  test.setTimeout(300000);
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  for(const [width,height] of viewports){
    await page.setViewportSize({width,height});await page.goto('/');await page.evaluate(()=>document.fonts.ready);
    await expect(page.getByRole('heading',{level:1,name:'Althafar Ali'})).toBeVisible();
    for(const id of ['work','sketchbook','journey','about','contact'])await expect(page.locator(`#${id}`)).toHaveCount(1);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth);
    expect(overflow,`home at ${width}`).toBeLessThanOrEqual(width);
    await loadVisibleMedia(page);
    await page.screenshot({path:`test-results/home-${width}-${height}.png`});
  }
  expect(errors).toEqual([]);
});

test('home: six chapters in order, DevMeet marked in progress, all other projects in the sketchbook',async({page})=>{
  await page.goto('/');
  const chapters=await page.locator('section[aria-labelledby^="chapter-"] h2').allTextContents();
  expect(chapters).toEqual(['Mark Cuban Universe','Basil Joseph','Call Me Santa','Road to Doomsday','HuntIQ','DevMeet']);
  await expect(page.getByText('Case study when it ships')).toBeVisible();
  const cards=page.locator('#sketchbook a[href^="/work/"]');
  await expect(cards).toHaveCount(12);
  for(const slug of ['dodo-documentation','alba-cars','100xdev','video-on-demand','ocr-braille'])await expect(page.locator(`#sketchbook a[href="/work/${slug}"]`)).toHaveCount(1);
  await expect(page.locator('#journey li')).toHaveCount(7);
  await expect(page.locator('#journey')).toContainText('Late 2022');
});

test('chapter reveal: sketch inks into colour as you scroll',async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width:1440,height:900});await page.goto('/');
  const chapter=page.locator('section[aria-labelledby="chapter-call-me-santa"]');
  const ink=chapter.locator('[style*="--r"]').first();
  const top=await chapter.evaluate(el=>el.getBoundingClientRect().top+scrollY);
  await page.evaluate(t=>scrollTo(0,t-900),top);await page.waitForTimeout(500);
  const before=await ink.evaluate(el=>parseFloat(getComputedStyle(el).getPropertyValue('--r')));
  await page.evaluate(t=>scrollTo(0,t+1500),top);await page.waitForTimeout(800);
  const after=await ink.evaluate(el=>parseFloat(getComputedStyle(el).getPropertyValue('--r')));
  expect(before).toBeLessThan(.1);expect(after).toBeGreaterThan(.9);
});

test('sketchbook filters keep URL state; unknown projects 404',async({page})=>{
  await page.goto('/work');
  await page.getByRole('button',{name:'Web / Frontend',exact:true}).click();await expect(page).toHaveURL(/category=Web/);
  await page.reload();await expect(page.getByRole('button',{name:'Web / Frontend',exact:true})).toHaveAttribute('aria-pressed','true');
  const rows=page.locator('main a[href^="/work/"]').filter({has:page.locator('h3')});
  await page.getByRole('button',{name:'All',exact:true}).click();
  await expect(rows.nth(0)).toHaveAttribute('href','/work/huntiq');
  await expect(rows.nth(1)).toHaveAttribute('href','/work/mark-cuban-universe');
  await expect(rows.nth(2)).toHaveAttribute('href','/work/basil-joseph');
  await page.goto('/work/not-a-project');await expect(page.getByRole('heading',{name:'A different direction.'})).toBeVisible();
});

test('mobile navigation and reduced motion',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  await expect(async()=>{await page.getByRole('button',{name:/Menu|Close/}).click();await expect(page.getByRole('navigation',{name:'Main navigation'})).toBeVisible({timeout:1500});}).toPass({timeout:30000});
  await page.getByRole('link',{name:'Journey',exact:true}).click();await expect(page.getByRole('button',{name:'Menu'})).toHaveAttribute('aria-expanded','false');
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await expect(page.locator('video')).toHaveCount(0);
});

test('accessibility across home, sketchbook and case studies',async({page})=>{
  test.setTimeout(240000);
  // Scroll-linked fades are mid-animation by design; audit the settled, reduced-motion rendering.
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const route of ['/','/work','/work/mark-cuban-universe','/work/basil-joseph','/work/call-me-santa','/work/road-to-doomsday','/work/huntiq','/work/100xdev','/work/dodo-documentation']){
    await page.goto(route);expect((await axe(page)).violations,route).toEqual([]);
  }
});

test('case studies stay truthful and in bounds across viewports',async({page})=>{
  test.setTimeout(300000);
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  for(const [width,height] of viewports){
    await page.setViewportSize({width,height});
    for(const slug of ['index','basil-joseph','call-me-santa','road-to-doomsday','100xdev','huntiq','alba-cars']){
      await page.goto(slug==='index'?'/work':`/work/${slug}`);
      await page.evaluate(()=>document.fonts.ready);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),`${slug} at ${width}`).toBeLessThanOrEqual(width);
      await expect(page.locator('main')).not.toContainText(/public source|developer.supplied|requires confirmation|author.confirmed|evidence pending|media to be supplied/i);
      await loadVisibleMedia(page);
    }
  }
  expect(errors).toEqual([]);
});

test('resume downloads and contact points to email',async({page,request})=>{
  await page.goto('/');
  await expect(page.getByRole('link',{name:'Resume',exact:true}).first()).toHaveAttribute('download','');
  const pdf=await request.get('/resume/Althafar-Ali-Resume.pdf');
  expect(pdf.ok()).toBeTruthy();expect((await pdf.body()).subarray(0,5).toString()).toBe('%PDF-');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(1);
});
