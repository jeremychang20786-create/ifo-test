#pragma header

// Inevitable Fate intro look: the character turns into a dark silhouette with a glowing coloured outline
uniform vec3 uColor;
uniform float uDim;
uniform float uPx;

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
	float far = 1.0;
	for (int i = 0; i < 12; i++)
	{
		float a = float(i) * 0.5236;
		vec2 d = vec2(cos(a), sin(a));
		near = min(near, texture2D(bitmap, uv + d * px * uPx).a);
		far = min(far, texture2D(bitmap, uv + d * px * uPx * 2.0).a);
	}
	float edge = max(1.0 - smoothstep(0.15, 0.6, near), 0.3 * (1.0 - smoothstep(0.15, 0.6, far)));
	vec3 col = mix(c.rgb * uDim, uColor * c.a, edge);
	gl_FragColor = vec4(col, c.a);
}
