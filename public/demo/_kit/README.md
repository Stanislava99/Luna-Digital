# Demo kit

Shared booking widgets for the one-page demos in `public/demo/`. A new demo writes its own look and content and **no widget JS**.

## Use

```html
<link rel="stylesheet" href="/demo/_kit/kit.css">   <!-- before the page's own <style> -->
<style> :root{--ink:…;--line:…;--muted:…;--cream:…;--serif:…} … .save.warn{…} </style>
<script>document.documentElement.classList.add('js')</script>   <!-- top of <body> -->
…
<script src="/demo/_kit/kit.js"></script>
<script>
LunaKit({
  start:[2027,0,15], nights:2,          // default stay (month is 0-based); moves 2 weeks out once past
  units:{                               // one or more; first is the default
    a:{p:[120,150], max:4, seed:7,      // p: one price, or [weeknight, Fri/Sat night]
       img:'/demo/x/photos/a.jpg', sr:'Apartman', en:'Apartment'}  // img/sr/en only if #sumImg/#sumName exist
  },
  maxGuests:4, maxCh:3,                 // maxCh defaults to 4
  autoUnit:true,                        // optional: switch to a bigger unit when guests exceed it
  busy:[.38,.16],                       // optional: share of fake-booked [weekend, weekday] nights
  text:{sr:{extra:'Doručak', incl:'uključen'}, en:{extra:'Breakfast'}}  // override any label in kit.js TX
});
</script>
```

## What it does (all optional, it skips what the page lacks)

| Feature | Markup |
| --- | --- |
| SR/EN switch | `.lang button[data-l="sr"|"en"]`; any element with `data-en="English text"` |
| Calendar on the page | `#calS` |
| Date modal | `#dModal` with `#calM`, `#dTitle`, `#dSub`, `#dClear`, `[data-close]`; openers `[data-open="dates"]` |
| Hero fields | `#hA` `#hB` `#hG` |
| Guest picker | `#gBtn`, `#gpop` with `[data-k="ad"|"ch"][data-s="1"|"-1"]`, `#oAd` `#oCh` `#gDone` |
| Unit switch | `.seg button[data-u="<unit key>"]` |
| Price summary | `#sumBody`, `#sumSub`, `#sumImg`, `#sumName` |
| Solid nav on scroll | `#nav` gets `.solid` |
| Scroll reveal | `.rv` gets `.on` |

Reference page: `public/demo/villa-monteverde/index.html`.
