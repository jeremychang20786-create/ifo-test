#pragma header

// Inevitable Fate dark look: the character becomes a near-black silhouette with a thin glowing outline;
// bright fire/eye colours (orange, red) keep glowing like in the original
uniform vec3 uColor;
uniform float uDim;
uniform float uPx;
uniform float uEdge;
uniform float uGlow;

void main()
{
	vec2 uv = openfl_TextureCoordv;
	vec4 c = flixel_texture2D(bitmap, uv);
	if (c.a < 0.01)
	{
		gl_FragColor = vec4(0.0);
		return;
	}
	vec2 px = 1.0 / openfl_TextureSize;
	float near = 1.0;
	for (int i = 0; i < 12; i++)
	{
		float a = float(i) * 0.5236;
		vec2 d = vec2(cos(a), sin(a));
		near = min(near, texture2D(bitmap, uv + d * px * uPx).a);
	}
	float edge = (1.0 - smoothstep(0.2, 0.7, near)) * uEdge;
	vec3 rgb = c.a > 0.0 ? c.rgb / c.a : c.rgb;
	float warm = smoothstep(0.8, 0.95, rgb.r) * (1.0 - smoothstep(0.35, 0.5, rgb.b)) * (1.0 - smoothstep(0.7, 0.8, rgb.g));
	float white = smoothstep(0.82, 0.95, min(rgb.r, min(rgb.g, rgb.b)));
	float glow = uGlow > 1.5 ? white : (uGlow > 0.5 ? warm : 0.0);
	vec3 body = mix(c.rgb * uDim + vec3(0.01, 0.01, 0.04) * c.a, c.rgb, glow);
	gl_FragColor = vec4(mix(body, uColor * c.a, edge), c.a);
}
