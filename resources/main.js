/* PhosphorTerminal: the falling characters behind the screen, and the on/off switch.
 * The choice is kept in localStorage ('pt-rain'); a tiny head script applies it before first paint. */
( function () {
	var KEY = 'pt-rain',
		root = document.documentElement,
		GLYPHS = '01<>/\\|=+*#{}[]ABCDEF0123456789$%&',
		canvas, ctx, cols = [], fs = 16, timer = null, last = 0;

	function isOn() {
		return !root.classList.contains( 'pt-rain-off' );
	}

	function size() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		fs = window.innerWidth < 600 ? 13 : 16;
		cols = [];
		for ( var i = 0; i < Math.ceil( canvas.width / fs ); i++ ) {
			cols.push( Math.random() * -60 );
		}
	}

	function step() {
		ctx.fillStyle = 'rgba(2,8,4,0.12)';
		ctx.fillRect( 0, 0, canvas.width, canvas.height );
		ctx.font = fs + 'px "PT VT323", monospace';
		for ( var i = 0; i < cols.length; i++ ) {
			var y = cols[ i ];
			ctx.fillStyle = Math.random() < 0.04 ? '#d8ffe4' : '#2fd768';
			ctx.fillText( GLYPHS.charAt( Math.floor( Math.random() * GLYPHS.length ) ), i * fs, y * fs );
			cols[ i ] = ( y * fs > canvas.height && Math.random() > 0.97 ) ? 0 : y + ( i % 3 ? 1 : 0.7 );
		}
	}

	function loop( now ) {
		timer = null;
		if ( !isOn() || document.hidden ) {
			return;
		}
		if ( now - last > 70 ) {
			step();
			last = now;
		}
		timer = window.requestAnimationFrame( loop );
	}

	function start() {
		var still = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( still ) {
			// One still frame of characters instead of an animation
			for ( var k = 0; k < 200; k++ ) {
				step();
			}
			return;
		}
		if ( timer === null ) {
			timer = window.requestAnimationFrame( loop );
		}
	}

	function setButton( btn ) {
		if ( btn ) {
			btn.setAttribute( 'aria-pressed', isOn() ? 'true' : 'false' );
		}
	}

	function init() {
		canvas = document.getElementById( 'pt-rain' );
		if ( !canvas || !canvas.getContext ) {
			return;
		}
		ctx = canvas.getContext( '2d' );
		size();
		window.addEventListener( 'resize', size );
		document.addEventListener( 'visibilitychange', function () {
			if ( !document.hidden && isOn() ) {
				start();
			}
		} );

		var btn = document.getElementById( 'pt-rain-btn' );
		setButton( btn );
		if ( btn ) {
			btn.addEventListener( 'click', function () {
				var on = !isOn();
				root.classList.toggle( 'pt-rain-off', !on );
				try {
					localStorage.setItem( KEY, on ? 'on' : 'off' );
				} catch ( e ) { /* storage unavailable: the choice lasts for this page only */ }
				setButton( btn );
				if ( on ) {
					size();
					start();
				}
			} );
		}
		if ( isOn() ) {
			start();
		}
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
