#pragma header

// Inevitable Fate moods: uMix = grayscale amount, uDark = darken, uEdge = white outline strength
uniform float uMix;
uniform float uDark;
uniform float uEdge;

float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

void main()
{
	vec2 uv = openfl_TextureCoordv;
	vec4 c = flixel_texture2D(bitmap, uv);
	vec3 g = mix(c.rgb, vec3(lum(c.rgb)), uMix) * (1.0 - uDark);
	if (uEdge > 0.0)
	{
		vec2 px = 1.5 / openfl_TextureSize;
		float lx = lum(flixel_texture2D(bitmap, uv + vec2(px.x, 0.0)).rgb) - lum(flixel_texture2D(bitmap, uv - vec2(px.x, 0.0)).rgb);
		float ly = lum(flixel_texture2D(bitmap, uv + vec2(0.0, px.y)).rgb) - lum(flixel_texture2D(bitmap, uv - vec2(0.0, px.y)).rgb);
		float e = clamp(sqrt(lx * lx + ly * ly) * 3.0, 0.0, 1.0);
		g += vec3(e) * uEdge;
	}
	gl_FragColor = vec4(g, c.a);
}
